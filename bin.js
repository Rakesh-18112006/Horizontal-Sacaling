import os from "os";
import cluster from "cluster";
import app from "./index.js";

const PORT = 3000;

console.log(
  `Running on ${os.platform()} platform with ${os.cpus().length} CPU cores`,
);

const CPU_COUNT = os.cpus().length;
if (cluster.isPrimary){
    console.log(`number of cpus is ${CPU_COUNT}`);
    console.log(`Primary ${process.pid} is running`);

    //fork workers 
    for(let i=0 ; i<CPU_COUNT ; i++){
        cluster.fork();
    }

    cluster.on('exit' , (worker, code, signal) => {
        console.log(`worker ${worker.process.pid} died`);
        console.log('Starting a new worker');
        cluster.fork();
    });

}else {
   app.listen(PORT , () => {
    console.log(`Worker ${process.pid} started on port ${PORT}`);
   });
}

 