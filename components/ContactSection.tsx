"use client";

export default function ContactSection() {
    return (
        <footer id="contact" className="pt-24 px-4 border-t border-white/10 bg-racing-black text-white relative z-10 pb-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
                <div>
                    <h2 className="text-6xl font-heading font-bold uppercase mb-8">Get In Touch</h2>
                    <p className="text-xl text-gray-400 mb-8">Interested in sponsoring or learning more about our team?</p>
                    <a href="mailto:lightsout.sponsors@gmail.com" className="inline-block bg-racing-lime text-black px-8 py-4 font-bold uppercase hover:bg-white transition-colors">
                        Email Us
                    </a>
                </div>
                <div className="flex flex-col gap-6 justify-end items-start md:items-end">
                    <div>
                        <h4 className="text-gray-500 uppercase text-xs tracking-widest mb-2">Follow Us</h4>
                        <a href="https://instagram.com/lightsoutracingnc" className="text-2xl font-heading hover:text-racing-lime">@lightsoutracingnc</a>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-600 text-sm">© 2026 Lights Out Racing.<br />Cary, North Carolina.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
