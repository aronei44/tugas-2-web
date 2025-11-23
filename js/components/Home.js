export const Home = (async () => {
    const html = await fetch('/templates/home.html').then(res => res.text());

    return {
        template: html
    };
})()