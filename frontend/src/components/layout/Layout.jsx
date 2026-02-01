import Navbar from './Navbar';

// Main layout wrapper
export default function Layout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <main className="flex-1 container mx-auto px-6 py-8">
                {children}
            </main>
            <footer className="bg-white border-t border-gray-200 py-6">
                <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
                    © 2024 HostelHub. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
