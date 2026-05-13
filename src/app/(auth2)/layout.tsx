export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
       {children}
       <footer style={{background:"ghostwhite",
        padding:"1rem"
       }}>
        <p>Footer</p>
       </footer>
      </body>
    </html>
  )
}