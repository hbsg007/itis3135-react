import { Fragment, useEffect } from "react";
import { pages } from "./pages.jsx";

const course = "https://hbsg007.github.io/itis3135/";
const charlotte = "https://webpages.charlotte.edu/hgrewal1/";
const primary = [
    ["Home", "index.html"],
    ["Contract", "contract.html"],
    ["Introduction", "introduction.html"],
    ["About", "about.html"],
];
const profiles = [
    ["Hobby", course + "hobby/"],
    ["CLT Web", charlotte],
    ["GitHub.io", "https://hbsg007.github.io/"],
    ["GitHub", "https://github.com/hbsg007"],
    ["Course.io", course],
    ["freeCodeCamp", "https://www.freecodecamp.org/himmat_grewal"],
    ["Codecademy", "https://www.codecademy.com/profiles/HimmatGrewal"],
    ["LinkedIn", "https://www.linkedin.com/in/himmat-grewal-4552a9283"],
];

function Links({ items }) {
    return items.map(([label, href], index) => (
        <Fragment key={label}>{index > 0 && " | "}<a href={href}>{label}</a></Fragment>
    ));
}

function Header() {
    return (
        <header>
            <h1>Himmat Grewal's Honest Gorilla | ITIS3135</h1>
            <img src="./images/hg-logo.svg" alt="HG initials logo" width="96" height="96" />
            <p><em>Honest work. Strong foundations.</em></p>
            <nav aria-label="Course navigation"><Links items={primary} /></nav>
            <nav aria-label="Secondary navigation"><a href={course + "honestgorilla/"}>Honest Gorilla</a></nav>
        </header>
    );
}

function Footer() {
    return (
        <footer>
            <nav aria-label="My websites and profiles"><Links items={profiles} /></nav>
            <p>Designed by <a href={course + "grewalwebdesign.co/"}>Grewal Web Design</a> &copy;2026</p>
            <nav aria-label="Page validation">
                <a data-validator="html" href="https://validator.w3.org/check?uri=referer">Validate HTML</a>
                {" | "}
                <a data-validator="css" href="https://jigsaw.w3.org/css-validator/check/referer">Validate CSS</a>
            </nav>
        </footer>
    );
}

export function getPage(pathname) {
    const filename = pathname.split("/").pop() || "index.html";
    const page = filename.replace(/\.html$/i, "");
    return Object.hasOwn(pages, page) ? page : "index";
}

export default function App({ page }) {
    const { title, Content } = pages[page];

    useEffect(() => {
        document.title = title;
        const address = encodeURIComponent(window.location.href.split("#")[0]);
        document.querySelector('[data-validator="html"]').href = "https://validator.w3.org/nu/?doc=" + address;
        document.querySelector('[data-validator="css"]').href = "https://jigsaw.w3.org/css-validator/validator?uri=" + address;
    }, [title]);

    return (
        <>
            <a className="skip-link" href="#main-content">Skip to main content</a>
            <Header />
            <Content />
            <Footer />
        </>
    );
}
