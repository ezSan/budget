export const metadata = {
  title: 'Presupuestador Auto',
  description: 'Calculadora de financiación de vehículos',
};

import './globals.scss';

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <main className="container">
          {children}
        </main>
      </body>
    </html>
  );
}
