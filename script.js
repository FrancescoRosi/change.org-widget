const infoElement = document.querySelector("#info");
const widget = document.querySelector("#widget");
const searchParams = Object.fromEntries(new URLSearchParams(location.search));

if (location.search && searchParams.slug) {
    widget.classList.remove("hidden");
    if (searchParams.theme) widget.className = searchParams.theme;
    const petitionInfo = await fetch(`https://change-org-api.up.railway.app/p/${searchParams.slug}`)
        .then(response => response.json());

    if (petitionInfo.image) {
        widget.querySelector("#image").style.backgroundImage = `url(${petitionInfo.image})`;
        widget.querySelector("#background-image").style.backgroundImage = `url(${petitionInfo.image})`;
    };
    widget.querySelector("#title").innerText = petitionInfo.title;
    widget.querySelector("#starter").innerHTML = `Started by <b>${petitionInfo.starter}</b>`;
    if (!petitionInfo.victory) {
        widget.querySelector("#current-progress").style.width = `${petitionInfo.signatures / petitionInfo.goal * 100}%`;
        widget.querySelector("#signature-count").innerHTML = `<b>${new Intl.NumberFormat().format(petitionInfo.signatures)}</b> have signed.&nbsp;<br>Let's get to <b>${new Intl.NumberFormat().format(petitionInfo.goal)}</b>!`;
    } else {
        widget.querySelector("#petition-signatures").classList.add("is-victory");
        widget.querySelector("#petition-signatures").innerHTML = `<div id="victory">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="5 0.85 18 20.15"><path fill="currentColor" d="M5 21V4h6.25q-.125.475-.187.938T11 5.85q0 3.025 2.1 5.013T18 12.85q.5 0 1-.075t1-.225V16h-7l-.4-2H7v7zM18 .85q2.075 0 3.538 1.463T23 5.85t-1.463 3.538T18 10.85t-3.537-1.462T13 5.85t1.463-3.537T18 .85m-.725 7.25l3.475-3.45L19.7 3.6l-2.425 2.375L16.3 5l-1.05 1.075z"></path></svg> This petition made change with ${new Intl.NumberFormat().format(petitionInfo.signatures)} supporters!
        </div>
        <a id="sign-button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="2 4 19.5 17"><path fill="currentColor" d="M12 8H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1v4a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-4h3l5 4V4zm9.5 4c0 1.71-.96 3.26-2.5 4V8c1.53.75 2.5 2.3 2.5 4"></path></svg>Read its latest updates</a>`;
    };
    widget.querySelector("#sign-button").href = `https://www.change.org/p/${searchParams.slug}`;

    document.querySelector("#unofficial-disclaimer #small-disclaimer").addEventListener("click", () => document.querySelector("#unofficial-disclaimer").classList.toggle("active"));
} else {
    if (location.search && !searchParams.slug) infoElement.innerText = "Error: Petition slug not specified.";
    infoElement.classList.remove("hidden");
    widget.classList.add("hidden");

    document.body.style.overflowY = "auto";
    document.querySelector("iframe").src = "?slug=israel-out-of-eurovision-sbs-must-oppose-genocide-apartheid-illegal-occupation";
    document.querySelector("form").addEventListener("submit", e => {
        e.preventDefault();
        const slug = new URL(document.querySelector("#petition-url").value).pathname.split("/")[2];
        const theme = document.querySelector("input:checked").id.replace("-theme", "");
        let params = new URLSearchParams();
        params.set("slug", slug);
        if (theme != "auto") params.set("theme", theme);

        document.querySelector("#embed-url").value = new URL(`?${params.toString()}`, location.href);
        document.querySelector("#generated-url").classList.remove("hidden");
    });
};