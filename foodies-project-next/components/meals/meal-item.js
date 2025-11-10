import Link from 'next/link';
import Image from 'next/image';
import classes from './meal-item.module.css';

export default function MealItem({ title, slug, image, summary, creator }) {
    return (
        <article className={classes.meal}>
            <header>
                <div className={classes.image}>
                    {/* fill prop tell Next to fill available space with the image. An alternative would be to set wifth and height, but we dont know the dimensions in advance. 
                    We're using fill because we're loading images dynamically instead of importing, and Image component will not be able to determine width and height of 
                    a dynamically loaded and resolved image, the info is not available at buildtime but at runtime*/}
                    <Image src={image} alt={title} fill />
                </div>
                <div className={classes.headerText}>
                    <h2>{title}</h2>
                    <p>by {creator}</p>
                </div>
            </header>
            <div className={classes.content}>
                <p className={classes.summary}>{summary}</p>
                <div className={classes.actions}>
                    <Link href={`/meals/${slug}`}>View Details</Link>
                </div>
            </div>
        </article>
    );
}