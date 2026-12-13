export default function RootLayout({ children, modal }) {

    return (
        <html>
            <body>
                {children}
                {modal}  //named slot to show pop up
            </body>
        </html>
    );
}