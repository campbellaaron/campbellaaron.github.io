export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer">
        <p>© {new Date().getFullYear()} Aaron W. Campbell</p>
        <a className="text-link" href="#intro">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
