const title: string = "The Great Gatsby";
const author: string = "F. Scott Fitzgerald";
const isAvailable: boolean = true;

function getBookInfo(title: string, author: string): string {
    return `${title} — ${author}`;
}

const getAvailabilityMessage = (isAvailable: boolean): string => {
    if (isAvailable) {
        return "Книга доступна";
    } else {
        return "Книга выдана";
    }
};

console.log(getBookInfo(title, author));
console.log(getAvailabilityMessage(isAvailable));
console.log(getAvailabilityMessage(false));
