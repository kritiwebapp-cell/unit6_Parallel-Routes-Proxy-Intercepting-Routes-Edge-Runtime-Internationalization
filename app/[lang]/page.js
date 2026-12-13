export default async function Home({ params }) {

    const { lang } = await params;

    return (
        <h1>
            {lang === "hi" ? "नमस्ते दुनिया!" : "Hello World!"}
        </h1>
    );
}