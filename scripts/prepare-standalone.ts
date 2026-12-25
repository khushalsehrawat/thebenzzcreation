import { prepareStandalone } from "./standalone-output";

prepareStandalone().then(bundle => {
  console.log(bundle
    ? `Prepared standalone assets in ${bundle.directory}; no server started.`
    : "Standard Next.js output ready; no standalone asset copy required.");
}).catch(error => { console.error(error); process.exitCode = 1; });
