Administrera Molntjänster 

Lite info om applikationen

Det är en enkel blogg som jag har byggt med Node.js och Express. Man kan skriva och publicera inlägg. Inläggen kommer då att sparas MySQL databas.

Hur den körs:

	Först Klonar man repot: git clone https://github.com/AbdiMohamoudd/Administrera-Molntj-nster-Labb1.git
	sen Startar man: docker compose up –build
	Därefter Öppna webbläsaren: http://localhost:3000
	Slutligen så Stoppa: docker compose down

programval jag använt mig utav:

Node.js med Express
MySQL 8.0
Docker och Docker Compose

Jämförelse av pris

Containers på Azure kostar ca 247.48 x 2 kr/mån. Två VMs kostar ca 548.96kr/mån.

Lagring 25 GB på Azure Blob Storage och AWS S3 kostar båda ca 7kr totalt.

Containers vs vms

Containers är billigare och snabbare att skala. VMs är enklare men dyrare. VMs ger mer kontroll med den är ca nästan 55000 gånger mer per månad.
