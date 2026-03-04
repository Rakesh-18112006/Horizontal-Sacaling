//Assignment
//find the sum from 0 - 1000000000000
//use cluster module to fork the process and find the sum in each worker process
//print the final sum in the fastest way possible

import cluster from "cluster";
import os from "os";

const BIG_NUMBER = 1_000_000_000;

const CPU_COUNT = os.cpus().length; 
const chunkSize = Math.ceil(BIG_NUMBER / CPU_COUNT);

if(cluster.isPrimary){
    console.time('Total Sum Calculation');
    console.log('i am primary process');
    let totalSum = 0;
    let completedWorkers = 0;

    for(let i=0 ; i<CPU_COUNT ; i++){
        const worker = cluster.fork();
        worker.send({start: i*chunkSize, end: Math.min((i+1)*chunkSize, BIG_NUMBER)});
        worker.on('message' , (msg) => {
            totalSum += msg.sum;
            completedWorkers++;
            if(completedWorkers === CPU_COUNT){
                console.timeEnd('Total Sum Calculation');
                 console.log(`Total Sum from 0 to ${BIG_NUMBER} is ${totalSum}`);
            }
        });
    }
}else {
    process.on('message', (msg) => {
        const {start, end} = msg;
        let sum = 0;
        for(let i=start ; i<end ; i++){
            sum += i;
        }
        process.send({sum});
    });
}