import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import MuiRegistry from "@/lib/MuiRegistry";
import { theme } from "@/lib/theme";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Assessment TaskBoard — Demo",
  description: "Demo",
};

export default function RootLayout({ 
  children }: { children: React.ReactNode }) {
  return (
    <html lang="en" 
    className={`${sora.variable} ${jetbrains.variable}`}>
      <body className="font-display antialiased">
        <MuiRegistry>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </MuiRegistry>
      </body>
    </html>
  );
}
