'use client';
import './globals.css';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { Suspense } from 'react'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<div>Loading...</div>}>
          <Theme
            accentColor="blue"
            grayColor="sand"
            radius="large"
            scaling="100%"
          >
            {children}
          </Theme>
        </Suspense>

      </body>
    </html>
  );
}
