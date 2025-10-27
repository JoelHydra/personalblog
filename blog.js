document.addEventListener('DOMContentLoaded', function () {
    const about = document.querySelector('.about-you-nav');
    const name = document.getElementById('name');
    const welcome = document.querySelector('.welcome-area');
    const aboutYou = document.querySelector('.about-area');
    const blogNav = document.querySelector('.blog-post-nav');
    const blogArea = document.querySelector('.blog-area');
    const portfolio = document.querySelector('.portfolio-area');
    const portfolioNav = document.querySelector('.portfolio-nav');
    const econometrics = document.getElementById('econometrics');
    const econometricsProject = document.querySelector('.project-area-econ');

    if (about) {
        about.addEventListener('click', () => {
            welcome.style.display = "none";
            aboutYou.style.display = "flex";
            blogArea.style.display = "none";            portfolio.style.display = "none";
            econometricsProject.style.display = "none";
        });
    }
    if (name) {
        name.addEventListener('click', () => {
            welcome.style.display = "flex";
            aboutYou.style.display = "none";
            blogArea.style.display = "none";            portfolio.style.display = "none";
            econometricsProject.style.display = "none";
        });
    }
    if (portfolioNav) {
        portfolioNav.addEventListener('click', () => {
            welcome.style.display = "none";
            aboutYou.style.display = "none";            blogArea.style.display = "none";
            portfolio.style.display = "flex";
            econometricsProject.style.display = "none";
        });
    }
    if (blogNav) {
        blogNav.addEventListener('click', () => {
            welcome.style.display = "none";
            aboutYou.style.display = "none";
            portfolio.style.display = "none";
            blogArea.style.display = "flex";
            econometricsProject.style.display = "none";
        });
    }
    if (econometrics) {
        econometrics.addEventListener('click', () => {
            welcome.style.display = "none";
            aboutYou.style.display = "none";
            portfolio.style.display = "none";
            econometricsProject.style.display = "flex";
        });
    }
});
