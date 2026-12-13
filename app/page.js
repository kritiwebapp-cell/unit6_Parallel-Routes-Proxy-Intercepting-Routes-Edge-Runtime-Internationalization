import Link from "next/link";
import {redirect} from "next/navigation";

export default function Home() {
     redirect("/en");

    return (
        <div>
            <h1>Shopping Website</h1>

            <h2>Mobile Phone - ₹20,000</h2>

            <Link href="/products/1">
                View Product
            </Link>
            
           
          

        </div>
    );
}