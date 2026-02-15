
import "./globals.css";

export default  function RootLayout ({
  children,
} : {
  children: React.ReactNode;
}){
  return(
    <html lang="en">
      <body className="bg-gray-100 min-h-screen p-6">
        {children}
      </body>
    </html>
  )
} 
