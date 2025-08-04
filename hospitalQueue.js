class HospitalQueue {
  constructor() {
    this.queue = []; // Queue untuk menyimpan pasien
  }

  addPatient(patient) {
    this.queue.push(patient); // Enqueue pasien
    console.log(`Pasien ${patient} ditambahkan ke antrian`);
  }

  servePatient() {
    if (this.queue.length > 0) {
      const patient = this.queue.shift(); // Dequeue pasien
      console.log(`Melayani pasien: ${patient}`);
    } else {
      console.log("Tidak ada pasien dalam antrian");
    }
  }
}

// Contoh penggunaan
const hospital = new HospitalQueue();
hospital.addPatient("Budi");
hospital.addPatient("Ani");
hospital.addPatient("Candra");
hospital.servePatient();
hospital.servePatient();
