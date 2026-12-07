// Page content follows the published ITIS3135 course pages.

function Home() {
    return (
        <main id="main-content">
            <h2>Home</h2>
            <p>
                Welcome to my ITIS3135 course website. I'm Himmat Grewal, and this
                site brings together my work in Front-End Web Development at UNC Charlotte.
                My course mascot is the Honest Gorilla.
            </p>
            <p>
                I will use this site to practice semantic HTML, CSS, JavaScript,
                accessible design, and publishing working pages on the web.
            </p>
            <section>
                <h3>Explore the Course Site</h3>
                <ul>
                    <li><a href="introduction.html">My introduction</a> shares my background, interests, and current studies.</li>
                    <li><a href="contract.html">My course contract</a> records my agreement to the course expectations.</li>
                    </ul>
            </section>
        </main>
    );
}

function Introduction() {
    return (
        <main id="main-content">
            <h2 id="grewal-himmat">Introduction: Himmat Grewal</h2>

            {/* The course checker specifically requests an h6 display name. */}
            <h6 aria-level="3">Himmat Grewal ~ Honest Gorilla</h6>

            <figure>
                <img src="https://hbsg007.github.io/itis3135/images/himmat-grewal.jpeg" alt="Himmat Grewal sitting indoors with a small dog" width="1536" height="2048" />
                <figcaption>
                    Sitting with a dog.
                </figcaption>
            </figure>

            <p>
                I’m a Computer Science student at UNC Charlotte with a concentration
                in Cybersecurity. I’m interested in technology and cybersecurity,
                and I want to build my skills and get real experience in the field.
                I’m looking forward to learning more this semester and getting to
                know everyone in the class.
            </p>

            <ul>
                <li>
                    <strong>Personal Background:</strong> I’m from North Carolina and I enjoy spending time with my
                    friends and family. I also like staying active and learning
                    about technology.
                </li>

                <li>
                    <strong>Professional Background:</strong> I’m interested in cybersecurity and looking for opportunities
                    to gain experience in the field.
                </li>

                <li>
                    <strong>Academic Background:</strong> I’m a Computer Science student at UNC Charlotte with a
                    concentration in Cybersecurity. I’m a junior and plan to
                    graduate in May 2027.
                </li>

                <li>
                    <strong>Background in This Subject:</strong> I want to improve my web development skills and learn how to
                    build better interactive websites.
                </li>

                <li>
                    <strong>Primary Work Computer:</strong> MacBook running macOS.
                </li>

                <li>
                    <strong>Primary Work Location:</strong> I usually do my work at home.
                </li>

                <li>
                    <strong>Alternate Computer &amp; Location:</strong> I would use a computer at the UNC Charlotte library if I
                    couldn’t use my own computer.
                </li>

                <li>
                    <strong>Courses I’m Taking, &amp; Why:</strong>

                    <ol>
                        <li>
                            <strong>ITSC 3688 - Computing and AI: Ethics, Society:</strong> I’m taking this course to learn more about the ethical
                            and social effects of computing and artificial
                            intelligence.
                        </li>

                        <li>
                            <strong><a href="contract.html">ITIS 3135 - Front-End Web Application Development</a>:</strong> I’m taking this course to improve my web development
                            skills and learn how to build better interactive
                            websites.
                        </li>

                        <li>
                            <strong>ITSC 3146 - Intro Operating Systems &amp; Networking:</strong> I’m taking this course to strengthen my understanding
                            of operating systems and computer networks, which are
                            important for cybersecurity.
                        </li>

                        <li>
                            <strong>ITIS 3200 - Intro to Information Security &amp; Privacy:</strong> I’m taking this course because cybersecurity is my
                            concentration and I want to build a stronger foundation
                            in information security and privacy.
                        </li>

                        <li>
                            <strong>ITSC 2175 - Logic and Algorithms:</strong> I’m taking this course to improve my problem-solving
                            skills and better understand the logic behind algorithms.
                        </li>

                        <li>
                            <strong>ITSC 3155 - Software Engineering:</strong> I’m taking this course to learn how software is designed,
                            developed, tested, and maintained in a professional
                            environment.
                        </li>
                    </ol>
                </li>

                <li>
                    <strong>Something to Remember Me By:</strong> I’m interested in cybersecurity and always looking for
                    opportunities to keep learning.
                </li>
            </ul>

            <blockquote cite="https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says">
                <p>
                    “Your time is limited, so don’t waste it living someone else’s life.”
                </p>
                <p>- Steve Jobs, Stanford commencement address, 2005</p>
            </blockquote>
        </main>
    );
}

function Contract() {
    return (
        <main id="main-content">
            <h2>Contract</h2>
            <p>
                I, <a href="introduction.html">Himmat Grewal</a>, agree to abide by
                the terms of the course contract in my Fall 2026, ITIS3135,
                Front-End Web Application Development class with my instructor, Professor D.I. von Briesen.
            </p>
            <p>
                I understand that all work that I do on publicly available online tools
                will be available to the world and will not put information there that
                is inappropriate for schoolwork, or that I wish to keep private. I also
                understand that it is my work that counts for attendance, not logins
                or showing up for class.
            </p>
            <p>
                As such, failure to turn in assignments may show as absences. I also
                understand that given the structure and content of this class it's
                possible to find many examples online or even view my classmates' code
                directly. I swear that I will only use these resources to learn and
                will not cut and paste code except where I have properly given credit
                and never from my classmates.
            </p>
            <p>Signed: <em>Himmat Grewal, <time dateTime="2026-09-03">09/03/2026</time></em></p>
        </main>
    );
}

function About() {
    return (
        <main id="main-content">
            <h2>About</h2>
            <p>
                This course site demonstrates my work for ITIS3135 —
                Front-End Web Application Development at UNC Charlotte, taught by
                Professor D.I. von Briesen. The
                {" "}<a href="https://divonbriesen.github.io/teaching/itis3135/">instructor's course website</a>{" "}
                provides more information about the class, its assignments, and its standards.
            </p>
            <p>
                The course builds practical experience in front-end web application
                development through several websites with different purposes. I use
                HTML, CSS, JavaScript, and a variety of development tools to practice
                organizing content, designing usable pages, checking accessibility,
                and publishing work on the web.
            </p>
            <section>
                <h3>Tools Used in the Course</h3>
                <ul>
                    <li><strong>VS Code:</strong> editing and organizing website files.</li>
                    <li><strong>Emmet within VS Code:</strong> writing common HTML structures efficiently.</li>
                    <li><strong>SFTP through FileZilla:</strong> transferring files to Charlotte's webspace.</li>
                    <li><strong>Git through GitHub Desktop and GitHub.com:</strong> tracking changes and publishing the GitHub Pages copy.</li>
                    <li><strong>Browser tools:</strong> inspecting page structure, debugging scripts, and checking responsive layouts.</li>
                    <li><strong>The Accumulus Validator:</strong> checking markup and reviewing accessibility results.</li>
                    <li><strong>The Vicunadator:</strong> checking the course's structural and naming standards.</li>
                </ul>
            </section>
            <section>
                <h3>Sites and Projects</h3>
                <ul>
                    <li><a href="https://hbsg007.github.io/">Personal home portfolio</a>: a separate introduction to me and my interests, outside the course folder.</li>
                    <li><a href="https://hbsg007.github.io/itis3135/">Course site</a>: this collection of ITIS3135 assignments and exercises.</li>
                    <li><a href="https://hbsg007.github.io/itis3135/grewalwebdesign.co/">Design firm</a>: Grewal Web Design, my fictional design and consulting brand.</li>
                    <li><a href="https://hbsg007.github.io/itis3135/stuff/My%20CRAPpy%20PaGe%20%21.HTM">CRAPpy page</a>: an intentionally poorly designed page that demonstrates habits to avoid elsewhere.</li>
                    <li><strong>Whimsical product company:</strong> a planned business site built around my mascot and a product idea.</li>
                    <li><strong>Student, colleague, or peer management tool:</strong> a planned interactive tool for organizing information about people.</li>
                    <li><strong>Client project website:</strong> a planned site developed around a client's needs.</li>
                    <li><strong>Volleyball hobby site:</strong> my standalone site about learning and enjoying volleyball, linked in the footer.</li>
                </ul>
            </section>
            <p>
                I used ChatGPT to help draft HTML, CSS, and JavaScript. I am responsible
                for reviewing the code, understanding how it works, checking the content,
                and following the course's attribution rules.
            </p>
        </main>
    );
}

export const pages = {
    index: { title: "Himmat Grewal's Honest Gorilla | ITIS3135 | Home", Content: Home },
    introduction: { title: "Himmat Grewal's Honest Gorilla | ITIS3135 | Introduction: Himmat Grewal", Content: Introduction },
    contract: { title: "Himmat Grewal's Honest Gorilla | ITIS3135 | Contract", Content: Contract },
    about: { title: "Himmat Grewal's Honest Gorilla | ITIS3135 | About", Content: About }
};
