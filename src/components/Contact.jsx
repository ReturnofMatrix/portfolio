export default function Contact() {
  return (
    <section id="contact" className="px-12 py-20 border-t border-gray-800">
      <h2 className="text-4xl font-bold mb-10">Contact</h2>
      <div className="space-y-3 text-gray-300 mb-8">
        <p>📞 8999729065</p>
        <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=roshanbhogan007@gmail.com" 
            className="underline"
        >
        ✉️ roshanbhogan007@gmail.com
        </a>

        <p><a className="underline" href="https://www.linkedin.com/in/roshan-bhogan-289899151/">🔗 linkedin.com/in/roshan-bhogan</a></p>
        <p><a className="underline" href="https://github.com/ReturnofMatrix?tab=repositories">💻 github.com/ReturnofMatrix</a></p>
      </div>
    </section>
  );
}