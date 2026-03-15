import { Linkedin, Mail, Smartphone, ExternalLink, Github } from "lucide-react";
import { SalesforceIcon } from "@/components/Header";

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-[#0a0a0a] border-t border-white/10 py-16 px-6 relative z-20">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
        <div className="flex flex-col items-center md:items-start gap-4 text-gray-400">
          <h3 className="text-white text-xl font-bold tracking-tight">Rushi Desai</h3>
          <p className="text-sm">Salesforce Developer</p>
          <div className="flex gap-4 mt-2">
            <a href="mailto:rushidesai7355@gmail.com" className="hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
              <Mail className="w-5 h-5" />
            </a>
            <a href="tel:+919499755847" className="hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
              <Smartphone className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/developer-rushi-desai/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://github.com/RushiDesai2k26" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10 title-GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.salesforce.com/trailblazer/zj2devd7mpzyihq89b" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10 title-Trailhead">
              <SalesforceIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2 text-sm text-gray-500">
          <a href="mailto:rushidesai7355@gmail.com" className="hover:text-gray-300 transition-colors">rushidesai7355@gmail.com</a>
          <a href="tel:+919499755847" className="hover:text-gray-300 transition-colors">+91-9499755847</a>
          <p className="mt-6 uppercase tracking-widest text-xs opacity-50">
            © {new Date().getFullYear()} Rushi Desai
          </p>
        </div>
      </div>
    </footer>
  );
}
