import Link from "next/link"
import ShareMeals from "./share/page";
import classes from "./page.module.css";
import MealGrid from "@/components/meals/meal-grid"
import {getMeals} from "@/lib/meals"
import { Suspense } from "react";

async function Meals(){
    const meals = await getMeals();
    return(
          <MealGrid meals={meals} />
    )
}

export default function MealsPage() {
    
    return (
    <>
    <header className={classes.header}>
        <h1>Our Delicious Meals</h1>
        <p>Discover a world of flavors with our diverse selection of meals. <span className={classes.highlight}>For You</span></p>
        
           <p className={classes.cta}> <Link href="/meals/share" className={classes.cta}>
                Share Your Meals
            </Link>
        </p>
    </header>
    <main className={classes.main}>
        <Suspense   fallback={<p className={classes.loading}>Loadingg...</p>} >
            <Meals/>
        </Suspense>
    </main>
    </>)
}