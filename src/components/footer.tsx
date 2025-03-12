import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-background text-muted-foreground py-8 mt-auto">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">NoteNinja</h3>
                        <p className="text-sm">
                            Your ultimate platform for note sharing and collaboration.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-white transition-colors">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-white transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact</h4>
                        <p className="text-sm">
                            Email: pakalonn@stud.ntnu.no
                            <br />
                            Location: Trondheim, Norway
                        </p>
                    </div>
                </div>
                <div className="border-t border-border mt-8 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} NoteNinja. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;