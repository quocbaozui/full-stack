const xhr = new XMLHttpRequest
const url = "./health_article.json"

xhr.open("get", url, true)
xhr.responseType = 'json'
xhr.onload = function() {
    const articlesDiv  = document.getElementById('articles')
    const articles = xhr.response.articles
    articles.forEach(article => {
        var articleDiv = document.createElement('div');
        articleDiv.classList.add('article');

        var title = document.createElement('h2');
        title.textContent = article.title;

        var description = document.createElement('p');
        description.textContent = article.description;

        var waysHeader = document.createElement('h3');
        waysHeader.textContent = 'Ways to Achieve:';

        var wayList = document.createElement('ul')
        article.ways_to_achieve.forEach(way => {
            var listItem = document.createElement('li')
            listItem.textContent = way
            wayList.appendChild(listItem)
        })

        var benefitsHeader = document.createElement('h3');
        benefitsHeader.textContent = 'Benefits:';
        var benefitsList = document.createElement('ul');
        article.benefits.forEach(function(benefit) {
            var listItem = document.createElement('li');
            listItem.textContent = benefit;
            benefitsList.appendChild(listItem);
        });

        articleDiv.appendChild(title);
        articleDiv.appendChild(description);
        articleDiv.appendChild(waysHeader);
        articleDiv.appendChild(wayList);
        articleDiv.appendChild(benefitsHeader);
        articleDiv.appendChild(benefitsList);

        articlesDiv.appendChild(articleDiv);
    })

    
}

xhr.send()