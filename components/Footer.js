export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container-wide">
        <p>
          Let&apos;s talk — email me at{" "}
          <a href="mailto:mr.adhon01@gmail.com">mr.adhon01@gmail.com</a>,
          or find me on{" "}
          <a
            href="https://github.com/adhon-01"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>{" "}
          and{" "}
          <a
            href="https://linkedin.com/in/mradhon"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          .
        </p>
        <p>&copy; {new Date().getFullYear()} Muhammad Romadhon</p>
      </div>
    </footer>
  );
}
