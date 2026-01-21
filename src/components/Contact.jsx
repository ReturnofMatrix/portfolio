export default function Contact() {
  return (
    <section className="border-t border-gray-800 px-6 py-16 sm:px-12 sm:py-20">
      <h2 className="text-3xl font-bold mb-8 sm:text-4xl sm:mb-10">Contact</h2>
      <div className="space-y-3 text-gray-300 mb-8">
        <p>📞 8999729065</p>
        <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=roshanbhogan007@gmail.com" 
            className="break-all underline"
            target="_blank"
            rel="noreferrer"
        >
        ✉️ roshanbhogan007@gmail.com
        </a>

        <p>
          <a className="break-all underline" href="https://www.linkedin.com/in/roshan-bhogan-289899151/" target="_blank" rel="noreferrer">
            🔗 linkedin.com/in/roshan-bhogan
          </a>
        </p>
        <p>
          <a className="break-all underline" href="https://github.com/ReturnofMatrix?tab=repositories" target="_blank" rel="noreferrer">
            💻 github.com/ReturnofMatrix
          </a>
        </p>
      </div>
    </section>
  );
}