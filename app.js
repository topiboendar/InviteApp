const eventCreated = [
  {
    name: "UISI 10th Commencement",
    category: "Graduation",
    place: "Gedung Wisma A. Yani",
    date: "Oct 12, 2026",
    time: "08:00",
    img: "premium_photo-1713296254777-0a89f05dcb60.avif",
  },
  {
    name: "Acara Pernikahan Adit & Sarah",
    category: "Wedding",
    place: "Palacio Wedding Chapel, Surabaya",
    date: "June 14, 2026",
    time: "10:00",
    img: "photo-1469371670807-013ccf25f16a.avif",
  },
  {
    name: 'LANY: "a beautiful blur " Tour',
    category: "Concert",
    place: "Lapangan GBK, Jakarta",
    date: "Oct 29, 2026",
    time: "19:00",
    img: "photo-1565035010268-a3816f98589a.avif",
  },
  {
    name: "UMG 84th Graduation",
    category: "Graduation",
    place: "Hall Sang Pencerah UMG, Gresik",
    date: "May 23, 2026",
    time: "07:30",
    img: "premium_photo-1713296254777-0a89f05dcb60.avif",
  },
  {
    name: "ONE OK ROCK: Asia Tour",
    category: "Concert",
    place: "Lapangan GBK, Jakarta",
    date: "May 16, 2026",
    time: "20:00",
    img: "photo-1565035010268-a3816f98589a.avif",
  },
];

// const eventImg = document.getElementById("imgEvent");
// const eventName = document.getElementById("eventName");
// const eventCategory = document.getElementById("eventCategory");
// const eventPlace = document.getElementById("eventPlace");
// const eventTime = document.getElementById("eventTime");

const container = document.getElementById("eventContent");

for (const data of eventCreated) {
  // Logic to split "Oct 12, 2026" into Month and Day
  const dateParts = data.date.split(" "); // ['Oct', '12,', '2026']
  const month = dateParts[0].toUpperCase().replace(",", "");
  const day = dateParts[1].replace(",", "");
  const year = dateParts[2];

  //   buat card view untuk setiap event

  const eventHTML = `
    <div class="col-xl-3 col-md-6 mb-4">
        <div class="card shadow">
            <img
                class="card-img-top"
                src="${data.img}"
                alt="event-image"
                style="object-fit: cover; height: 180px;"
            />
            <div class="card-body p-0">
                <div class="row no-gutters">
                    <div class="col-auto border d-flex flex-column justify-content-center align-items-center p-4">
                        <span class="badge badge-danger text-uppercase mt-1 mb-3 p-2">${month}</span>
                        <h1 class="h3 font-weight-bold">${day}</h1>
                        <p class="border-top pt-2">${year}</p>
                    </div>
                    <div class="col p-3 border border">
                        <span class="badge badge-secondary text-uppercase mt-1 mb-3 p-2">
                            ${data.category}
                        </span>    
                        <h1 class="h5 card-title mb-1">
                            ${data.name}
                        </h1>
                        
                        <ul class="list-unstyled mt-3">
                            <li class="d-flex align-items-center mb-1">
                                <i class="fas fa-map-marker-alt fa-sm" style="padding: 0 2px;"></i>
                                <p class="mb-0 ml-2" id="eventPlace">${data.place}</p>
                            </li>
                            <li class="d-flex align-items-center">
                                <i class="fas fa-clock fa-sm"></i>
                                <p class="mb-0 ml-2" id="eventTime">${data.time}</p>
                            </li>
                        </ul>
                        <a class="text-uppercase d-flex align-items-center justify-content-end pr-2 font-weight-bold" href="#" style="font-size: 14px; letter-spacing: .05em; "> 
                            detail <i class="fas fa-arrow-right fa-sm ml-2"></i>
                        </a>
                    </div>
                
                </div>
                
            </div>
        </div>
    </div>
  `;

  container.innerHTML += eventHTML;
}
