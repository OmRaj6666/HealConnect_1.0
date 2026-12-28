// footer.js
import { FaGithub, FaTwitter, FaLinkedin, FaHeart, FaCodeBranch } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800 bg-gradient-to-r from-gray-900 via-gray-950 to-black text-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
        {/* Top section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Left: brand + message */}
          <div>
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              HealConnect
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <FaCodeBranch className="text-xs" />
                Open Source
              </span>
            </h2>
            <p className="mt-2 text-sm text-gray-400 max-w-md">
              Building secure, intelligent and interoperable healthcare tools in the open.
              Fork it, improve it, and help shape the future of connected care.
            </p>
          </div>

          {/* Middle: quick links */}
          <div className="flex flex-wrap gap-6 text-sm">
            <div>
              <h3 className="text-gray-200 font-semibold mb-2 text-xs uppercase tracking-wide">
                Project
              </h3>
              <ul className="space-y-1">
                <li>
                  <a
                    href="https://github.com/healconnect"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    GitHub Organization
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/healconnect/quantum-core"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    Quantum Core Repo
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/healconnect/quantum-core/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    Report an Issue
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-200 font-semibold mb-2 text-xs uppercase tracking-wide">
                Contribute
              </h3>
              <ul className="space-y-1">
                <li>
                  <a
                    href="https://github.com/healconnect/quantum-core/blob/main/CONTRIBUTING.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    Contribution Guide
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/healconnect/quantum-core/pulls"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    Open Pull Requests
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/healconnect/quantum-core/blob/main/LICENSE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    License (MIT)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: social */}
          <div className="flex flex-col items-start md:items-end gap-3">
            <span className="text-xs uppercase tracking-wide text-gray-400">
              Connect with the maintainers
            </span>
            <div className="flex gap-3">
              <a
                href="https://github.com/healconnect"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-900 border border-gray-700 hover:border-white hover:text-white transition"
              >
                <FaGithub />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-900 border border-gray-700 hover:border-white hover:text-white transition"
              >
                <FaTwitter />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-900 border border-gray-700 hover:border-white hover:text-white transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-8 pt-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>
            © {year} HealConnect Quantum · Open source, community driven.
          </p>
          <p className="flex items-center gap-1">
            Made with <FaHeart className="text-red-500" /> for better healthcare systems.
          </p>
        </div>
      </div>
    </footer>
  );
}
