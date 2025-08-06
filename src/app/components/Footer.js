export default function Footer() {
  return (
    <footer className=" py-6 px-4 text-center flex flex-col items-center gap-4">
      {/* Social icons */}
      <div className="flex gap-6">
        {/* Instagram */}
        <a
          href="https://instagram.com/sandytoeshostel"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <i class="uil uil-instagram"></i>
        </a>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/kiban.surfhostel/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <i class="uil uil-facebook-f"></i>
        </a>
      </div>

      {/* Copyright */}
      <p className="text-sm text-gray-600">© 2025 Sandy Toes Hostel</p>
    </footer>
  );
}
