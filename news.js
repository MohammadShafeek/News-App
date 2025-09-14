const API_KEY = "559d520b892c48e0bf9ea6c3410d38a0";
const url = "https://newsapi.org/v2/everything?q="



window.addEventListener('load', () => fetchNews("India"));

// this function use to reload page when you click icon (shafeek news)
function reload(){
    window.location.reload();
}


async function fetchNews(query) {
    const res = await fetch(`${url}${query}&apiKey=${API_KEY}`);
    const data = await res.json();
    bindData(data.articles)
    
    
}
// yaha ek cloe bana rah hu jo main me put kiya jayega taki window pe multiple artical dikhe

function bindData(articles){
    const cardcontainer = document.getElementById('cards-container');
    const newsCardTemplate = document.getElementById('template-news-card');

    // ye empty kar rah hu taki aage anwali news add na ho nhi to bahut sari news ho jayegi example pahele 100 nwes hai aur aage 100 news ayegi to 200 news hojyegi jo bahut jyad hoyagi issi liye ye property us kiya hu taki purani news empty hojaye
    cardcontainer.innerHTML = '';
    articles.forEach(article => {
        if(!article.urlToImage) return;  // agr window pe image nhi arah hai to return ho jayeg
        const cardClone = newsCardTemplate.content.cloneNode(true);
        filDataInCard(cardClone, article); 
        cardcontainer.appendChild(cardClone);
    });

}

function filDataInCard(cardClone, article) {
    const newsImg = cardClone.querySelector('#news-img');
    const newsTitle = cardClone.querySelector('#news-title');
    const newsSource = cardClone.querySelector('#news-source');
    const newsDesc = cardClone.querySelector('#news-desc');

    newsImg.src = article.urlToImage;
    newsTitle.innerHTML = article.title;
    newsDesc.innerHTML = article.description;

    // add source + date
    newsSource.innerHTML = `${article.source.name} • ${new Date(article.publishedAt).toLocaleDateString()}`;

    cardClone.firstElementChild.addEventListener('click', () => {
        window.open(article.url, "_blank"); // ye property use kiya taki jaha se api araha hai o wala page open
    })
}
// ye ul ke liye property set kiya hu

let curSelectedNav = '';
function onNavItemClick(id) {
    fetchNews(id);
    const navItem = document.getElementById(id);
    curSelectedNav?.classList.remove('active');
    curSelectedNav = navItem;
    curSelectedNav.classList.add('active');
}

const searchButton = document.getElementById('search-button');
const searchText = document.getElementById('search-text');

searchButton.addEventListener('click', () =>{
    const query = searchText.value;
    if(!query) return;
    fetchNews(query);
    curSelectedNav?.classList.remove('active');
    curSelectedNav = null;
});

