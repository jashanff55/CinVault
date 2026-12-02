

const MovieForm = document.querySelector("#search-movie")
const movieInput = document.querySelector("#movie-input")
const movieHub = document.querySelector("#movie-hub")
const contactForm = document.querySelector("#contact-form")
const contactSuccess = document.querySelector("#contact-success")

MovieForm.addEventListener("submit", (e) => {
    e.preventDefault()
    let query = movieInput.value.trim()

    if (!query) {
        return
    }

    seachMovies(query)
})

async function seachMovies(moviename) {

    movieHub.innerHTML = `
        <div class="col-span-full flex justify-center py-16">
            <div class="loader h-12 w-12 animate-spin rounded-full border-4 border-vault-border border-t-vault-accent"></div>
        </div>`

    try {
        let response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(moviename)}`)
        let data = await response.json()

        if (data.Response === "True") {
            displayMovie(data.Search)
        } else {
            movieHub.innerHTML = `
                <p class="col-span-full py-16 text-center text-gray-400">${data.Error}</p>`
        }
    } catch (error) {
        movieHub.innerHTML = `
            <p class="col-span-full py-16 text-center text-red-400">Something went wrong. Please check your internet and try again.</p>`
    }
}

function displayMovie(data) {

    movieHub.innerHTML = ""

    data.forEach((movie) => {
        let div = document.createElement("div")
        div.dataset.imdbID = movie.imdbID
        div.setAttribute("class", "movie-card group cursor-pointer overflow-hidden rounded-xl border border-vault-border bg-vault-card transition duration-300 hover:-translate-y-1.5 hover:border-vault-accent/70 hover:shadow-xl hover:shadow-vault-accent/10")

        const poster = movie.Poster !== "N/A"
            ? `<img src="${movie.Poster}" alt="${movie.Title} poster" loading="lazy" class="h-full w-full object-cover transition duration-500 group-hover:scale-105">`
            : `<div class="flex h-full w-full items-center justify-center bg-vault-bg text-sm text-gray-500">No Poster</div>`

        div.innerHTML = `
            <div class="aspect-[2/3] overflow-hidden bg-vault-bg">
                ${poster}
            </div>
            <div class="p-3 sm:p-4">
                <p class="line-clamp-1 font-semibold text-white">${movie.Title}</p>
                <p class="mt-1 text-sm text-gray-400">${movie.Year}</p>
            </div>`

        movieHub.append(div)
    })
}

movieHub.addEventListener("click", (e) => {
    e.stopPropagation()

    const movieCard = e.target.closest(".movie-card")
    if (!movieCard) return

    const imdbID = movieCard.dataset.imdbID
    location.href = `movie-detail.html?id=${imdbID}`
})

// contact form (moved here from index.html)
contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    contactForm.reset()
    contactSuccess.classList.remove("hidden")
})