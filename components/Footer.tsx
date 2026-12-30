import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="wrap">
      <span>
        <b className="logo" aria-hidden="true">
          YK<span>.</span>
        </b>{" "}
        © {new Date().getFullYear()} Yedhu Krishnan
      </span>
      <a href="#home">
        Back to top <ArrowUp size={17} />
      </a>
    </footer>
  );
}
