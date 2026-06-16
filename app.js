const $form = document.querySelector("#search-form");
const $tripslist = document.querySelector("#trips-list");
const $departure = document.querySelector(".search-input");
const $arrival = document.querySelector(".search-input2");
const $asupprimer = document.querySelector("#svgsupprimer");
const $asupprimer2 = document.querySelector("#svgsupprimer2");
const $asupprimer3 = document.querySelector("#svgsupprimer3");
const $moretrips = document.querySelector("#more-trips");
const $postbtn = document.querySelector("#add-trips");
const $dialog = document.querySelector("dialog");
const $tripform = document.querySelector("#trips-form");

$postbtn.addEventListener("click", async (e) => {
	console.log("test");
	$dialog.showModal();
});

$tripform.addEventListener("submit", async (e) => {
	const formpost = {
		departure: $tripform.departure.value,
		arrival: $tripform.arrival.value,
		durationHours: $tripform.durationhours.value,
		durationMinutes: $tripform.durationminutes.value,
		price: $tripform.price.value,
	};

	const response = await fetch("http://10.69.4.8:3000/v1/trips", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: "Bearer 123",
		},
		body: JSON.stringify(formpost),
	});

	const data = await response.json();

	console.log(data);
});

const svgtemplate = `
  <svg width="17" height="60" viewBox="0 0 17 60" fill="none" xmlns="http://www.w3.org/2000/svg" > <path d="M16.3635 8.18182C16.3635 11.7545 14.0999 14.7818 10.909 15.9L10.909 44.1C14.0999 45.2182 16.3635 48.2455 16.3635 51.8182C16.3635 53.9881 15.5015 56.0692 13.9671 57.6036C12.4327 59.138 10.3517 60 8.18171 60C6.01175 60 3.93068 59.138 2.39629 57.6036C0.861898 56.0692 -0.000110626 53.9881 -0.000110626 51.8182C-0.000110626 48.2455 2.26353 45.2182 5.45443 44.1L5.45443 15.9C2.26353 14.7818 -0.000110626 11.7545 -0.000110626 8.18182C-0.000110626 6.01186 0.861898 3.93079 2.39629 2.3964C3.93068 0.862011 6.01175 0 8.18171 0C10.3517 0 12.4327 0.862011 13.9671 2.3964C15.5015 3.93079 16.3635 6.01186 16.3635 8.18182Z" fill="#001536"
										/>
									</svg>`;

const btnsvg = `<svg
										width="16"
										height="16"
										viewBox="0 0 16 16"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M0 6.92V8.92H12L6.5 14.42L7.92 15.84L15.84 7.92L7.92 0L6.5 1.42L12 6.92H0Z"
											fill="white"
										/>
									</svg>`;

async function card() {
	let departure = $departure.value;
	let arrival = $arrival.value;
	$asupprimer.remove();
	$asupprimer2.remove();
	$asupprimer3.remove();

	const response = await fetch(
		"http://10.69.4.8:3000/v1/trips?departure=" +
			departure +
			"&arrival=" +
			arrival,
		{
			headers: {
				Authorization: "Bearer 123",
			},
		},
	);
	const data = await response.json();

	for (let i = 0; i < data.length; i++) {
		const tripcard = document.createElement("div");
		tripcard.classList.add("trips-card");
		$tripslist.appendChild(tripcard);

		const img = document.createElement("img");
		img.classList.add("trips-card-img");
		img.src = data[i].cover;
		tripcard.appendChild(img);

		const tripcardcontent = document.createElement("div");
		tripcardcontent.classList.add("trips-card-content");
		tripcard.appendChild(tripcardcontent);

		const tripcardroute = document.createElement("div");
		tripcardroute.classList.add("trips-card-route");
		tripcardcontent.appendChild(tripcardroute);

		const tripcardrouting = document.createElement("div");
		tripcardrouting.classList.add("trips-card-routing");
		tripcardroute.appendChild(tripcardrouting);

		const svg = document.createElement("svg");
		svg.innerHTML = svgtemplate;
		tripcardrouting.appendChild(svg);

		const tripscardcities = document.createElement("div");
		tripscardcities.classList.add("trips-card-cities");
		tripcardrouting.appendChild(tripscardcities);

		const Pdeparture = document.createElement("p");
		Pdeparture.textContent = data[i].departure;
		tripscardcities.appendChild(Pdeparture);

		const Parrival = document.createElement("p");
		Parrival.textContent = data[i].arrival;
		tripscardcities.appendChild(Parrival);

		const tripscardduration = document.createElement("div");
		tripscardduration.classList.add("trips-card-duration");
		tripcardroute.appendChild(tripscardduration);

		const pduree = document.createElement("p");
		pduree.textContent = "Durée";
		tripscardduration.appendChild(pduree);

		const ptime = document.createElement("p");
		ptime.textContent = data[i].durationHours + " h " + data[i].durationMinutes;
		tripscardduration.appendChild(ptime);

		const hr = document.createElement("hr");
		tripcardcontent.appendChild(hr);

		const tripcardappend = document.createElement("div");
		tripcardappend.classList.add("trips-card-append");
		tripcardcontent.appendChild(tripcardappend);

		const tripcardprice = document.createElement("div");
		tripcardprice.classList.add("trips-card-price");
		tripcardappend.appendChild(tripcardprice);

		const h6 = document.createElement("h6");
		h6.textContent = "Dès";
		tripcardprice.appendChild(h6);

		const span = document.createElement("span");
		tripcardprice.appendChild(span);

		const h3 = document.createElement("h3");
		h3.textContent = data[i].price + "€";
		span.appendChild(h3);

		const btn = document.createElement("button");
		btn.classList.add("btn", "trips-btn");
		btn.innerHTML = btnsvg;
		tripcardappend.appendChild(btn);
	}
	$moretrips.classList.remove("btn-hidden");
}

$form.addEventListener("submit", async (e) => {
	e.preventDefault();
	card();
});

let counter = 1;

$moretrips.addEventListener("click", async (e) => {
	let departure = $departure.value;
	let arrival = $arrival.value;

	counter++;
	console.log(counter);

	const response = await fetch(
		"http://10.69.4.8:3000/v1/trips?departure=" +
			departure +
			"&arrival=" +
			arrival +
			"&page=" +
			counter,
		{
			headers: {
				Authorization: "Bearer 123",
			},
		},
	);
	const data = await response.json();
	console.log(response);

	for (let i = 0; i < data.length; i++) {
		const tripcard = document.createElement("div");
		tripcard.classList.add("trips-card");
		$tripslist.appendChild(tripcard);

		const img = document.createElement("img");
		img.classList.add("trips-card-img");
		img.src = data[i].cover;
		tripcard.appendChild(img);

		const tripcardcontent = document.createElement("div");
		tripcardcontent.classList.add("trips-card-content");
		tripcard.appendChild(tripcardcontent);

		const tripcardroute = document.createElement("div");
		tripcardroute.classList.add("trips-card-route");
		tripcardcontent.appendChild(tripcardroute);

		const tripcardrouting = document.createElement("div");
		tripcardrouting.classList.add("trips-card-routing");
		tripcardroute.appendChild(tripcardrouting);

		const svg = document.createElement("svg");
		svg.innerHTML = svgtemplate;
		tripcardrouting.appendChild(svg);

		const tripscardcities = document.createElement("div");
		tripscardcities.classList.add("trips-card-cities");
		tripcardrouting.appendChild(tripscardcities);

		const Pdeparture = document.createElement("p");
		Pdeparture.textContent = data[i].departure;
		tripscardcities.appendChild(Pdeparture);

		const Parrival = document.createElement("p");
		Parrival.textContent = data[i].arrival;
		tripscardcities.appendChild(Parrival);

		const tripscardduration = document.createElement("div");
		tripscardduration.classList.add("trips-card-duration");
		tripcardroute.appendChild(tripscardduration);

		const pduree = document.createElement("p");
		pduree.textContent = "Durée";
		tripscardduration.appendChild(pduree);

		const ptime = document.createElement("p");
		ptime.textContent = data[i].durationHours + " h " + data[i].durationMinutes;
		tripscardduration.appendChild(ptime);

		const hr = document.createElement("hr");
		tripcardcontent.appendChild(hr);

		const tripcardappend = document.createElement("div");
		tripcardappend.classList.add("trips-card-append");
		tripcardcontent.appendChild(tripcardappend);

		const tripcardprice = document.createElement("div");
		tripcardprice.classList.add("trips-card-price");
		tripcardappend.appendChild(tripcardprice);

		const h6 = document.createElement("h6");
		h6.textContent = "Dès";
		tripcardprice.appendChild(h6);

		const span = document.createElement("span");
		tripcardprice.appendChild(span);

		const h3 = document.createElement("h3");
		h3.textContent = data[i].price + "€";
		span.appendChild(h3);

		const btn = document.createElement("button");
		btn.classList.add("btn", "trips-btn");
		btn.innerHTML = btnsvg;
		tripcardappend.appendChild(btn);
	}
	$moretrips.classList.remove("btn-hidden");
});
