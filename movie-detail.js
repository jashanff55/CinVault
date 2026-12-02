const params = new URLSearchParams(location.search)
const imdbID = (params.get("id") || "").trim()
const movieDetail = document.querySelector("#movie-detail")

if (imdbID) {
    seachMovie(imdbID)
} else {
    showMessage("No movie selected. Please go back and choose a movie.")
}

async function seachMovie(imdbID) {

    movieDetail.innerHTML = `
        <div class="flex justify-center py-24">
            <div class="loader h-12 w-12 animate-spin rounded-full border-4 border-vault-border border-t-vault-accent"></div>
        </div>`

    try {
        let response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`)
        let data = await response.json()

        if (data.Response === "True") {
            document.title = `${data.Title} | CineVault`
            displayMovie(data)
        } else {
            showMessage(data.Error)
        }
    } catch (error) {
        showMessage("Something went wrong. Please check your internet and try again.", true)
    }
}

function showMessage(message, isError = false) {
    movieDetail.innerHTML = `
        <p class="py-24 text-center ${isError ? "text-red-400" : "text-gray-400"}">${message}</p>`
}

function displayMovie(data) {

    const poster = data.Poster !== "N/A"
        ? `<img src="${data.Poster}" alt="${data.Title} poster" class="h-full w-full object-cover">`
        : `<div class="flex h-full w-full items-center justify-center bg-vault-card text-gray-500">No Poster</div>`

    const genres = data.Genre !== "N/A"
        ? data.Genre.split(",").map((g) =>
            `<span class="rounded-full border border-vault-accent/40 bg-vault-accent/10 px-3 py-1 text-xs font-medium text-vault-accent">${g.trim()}</span>`
        ).join("")
        : ""

    const rating = data.imdbRating !== "N/A" ? data.imdbRating : "--"

    const info = [
        ["Director", data.Director],
        ["Writer", data.Writer],
        ["Actors", data.Actors],
        ["Language", data.Language],
        ["Country", data.Country]
    ].map(([label, value]) => `
        <div class="rounded-xl border border-vault-border bg-vault-card p-4">
            <p class="text-xs font-semibold uppercase tracking-wider text-gray-500">${label}</p>
            <p class="mt-1.5 text-sm text-gray-200">${value}</p>
        </div>`
    ).join("")

    movieDetail.innerHTML = `
    <div class="grid gap-10 md:grid-cols-[300px_1fr] lg:grid-cols-[360px_1fr]">

        <div class="mx-auto w-full max-w-xs md:max-w-none">
            <div class="aspect-[2/3] overflow-hidden rounded-2xl border border-vault-border shadow-2xl shadow-vault-accent/10">
                ${poster}
            </div>
        </div>

        <div>
            <h2 class="text-3xl font-extrabold leading-tight text-white sm:text-5xl">${data.Title}</h2>

            <div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-400">
                <p>${data.Year}</p>
                <span class="h-1 w-1 rounded-full bg-gray-600"></span>
                <p>${data.Runtime}</p>
                <span class="h-1 w-1 rounded-full bg-gray-600"></span>
                <p class="flex items-center gap-1.5 rounded-lg bg-yellow-400/10 px-3 py-1 font-semibold text-yellow-400">
                    &#9733; ${rating}<span class="font-normal text-yellow-400/70">/10</span>
                </p>
            </div>

            <div class="mt-5 flex flex-wrap gap-2">
                ${genres}
            </div>

            <section class="mt-8">
                <h3 class="mb-2 text-sm font-semibold uppercase tracking-wider text-white">Plot</h3>
                <p class="leading-relaxed text-gray-400">${data.Plot}</p>
            </section>

            <section class="mt-8 grid gap-4 sm:grid-cols-2">
                ${info}
            </section>

            <a href="https://www.imdb.com/title/${data.imdbID}" target="_blank" rel="noopener noreferrer"
                class="mt-8 inline-block rounded-xl bg-vault-accent px-8 py-3.5 font-semibold text-white transition hover:bg-vault-accentHover active:scale-95">
                View on IMDb
            </a>
        </div>
    </div>`
}
