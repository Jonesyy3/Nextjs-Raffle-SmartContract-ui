import "./globals.css";
import "@rainbow-me/rainbowkit/styles.css";
import { Providers } from "./providers/providers";
import { NotificationProvider } from "./providers/notificationProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <NotificationProvider>{children}</NotificationProvider>
        </Providers>
      </body>
    </html>
  );
}
