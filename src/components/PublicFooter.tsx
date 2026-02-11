import { Link } from "react-router-dom";
import { Stethoscope } from "lucide-react";

export function PublicFooter() {
    return (
        <footer className="border-t bg-white/10 backdrop-blur-md border-white/20">
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2">
                            <Stethoscope className="h-6 w-6 text-white" />
                            <span className="text-xl font-bold text-white">MediConnect</span>
                        </Link>
                        <p className="text-sm text-blue-100 max-w-xs">
                            Connecting patients with trusted healthcare providers instantly. No phone calls, no waiting.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-white">Product</h4>
                        <ul className="space-y-3 text-sm text-blue-100">
                            <li><Link to="/doctors" className="hover:text-white transition-colors">Find a Doctor</Link></li>
                            <li><Link to="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
                            <li><Link to="/for-doctors" className="hover:text-white transition-colors">For Doctors</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-white">Legal & Trust</h4>
                        <ul className="space-y-3 text-sm text-blue-100">
                            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link to="/hipaa" className="hover:text-white transition-colors">HIPAA Compliance</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-white">Contact</h4>
                        <ul className="space-y-3 text-sm text-blue-100">
                            <li>support@mediconnect.com</li>
                            <li>1-800-MEDICAL</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/20 text-center text-sm text-blue-200">
                    <p>&copy; {new Date().getFullYear()} MediConnect. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
