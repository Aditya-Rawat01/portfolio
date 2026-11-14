import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const jakarta = Plus_Jakarta_Sans({
    variable: "--font-jakarta",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t==='dark');}catch(e){}})();`;

export const metadata: Metadata = {
    metadataBase: new URL("https://ardev.in"),

    title: "Aditya Rawat — Engineer · Builder · Creator",
    description: "I learn, I explain, I build, I ship. A portfolio of engineering work and technical explainers by Aditya Rawat.",

    openGraph: {
        title: "Aditya Rawat — Engineer · Builder · Creator",
        description: "I learn, I explain, I build, I ship. A portfolio of engineering work and technical explainers by Aditya Rawat.",
        url: "https://ardev.in",
        siteName: "Aditya Rawat",
        images: [
            {
                url: "/og.png",
                width: 1200,
                height: 630,
                alt: "Aditya Rawat Portfolio",
            },
        ],
        locale: "en_US",
        type: "website",
    },

    twitter: {
        card: "summary_large_image",
        title: "Aditya Rawat — Engineer · Builder · Creator",
        description: "I learn, I explain, I build, I ship.",
        images: ["/og.png"],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body
                className={`${jakarta.variable} ${geistMono.variable} antialiased`}
            >
                <ThemeProvider>{children}</ThemeProvider>
                <Analytics />
            </body>
        </html>
    );
}
