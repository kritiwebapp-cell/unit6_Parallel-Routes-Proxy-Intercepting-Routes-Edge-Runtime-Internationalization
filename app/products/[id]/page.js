export default async function Product({ params }) {

    const { id } = await params;

    return (
        <div>
            <h1>Full Product Details</h1>
            <h2>Product ID: {id}</h2>
            <p>Mobile Phone - ₹20,000</p>
        </div>
    );
}