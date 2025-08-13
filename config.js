// Copyright © 2025 by AlandPutraY. All rights reserved.

const HOSPITAL_CONFIG = {
	
    name: "RSU Muhammadiyah Rogojampi",
    shortName: "RSUM Rogojampi",
    type: "Rumah Sakit Umum",
    accreditation: "Terakreditasi KARS",

	
    contact: {
        address: {
            street: "Jalan Diponegoro No.20",
            village: "Dusun Sidomulyo, Gitik",
            district: "Kec. Rogojampi",
            regency: "Kabupaten Banyuwangi",
            province: "Jawa Timur",
            postalCode: "68462",
            fullAddress: "Jalan Diponegoro No.20, Dusun Sidomulyo, Gitik, Kec. Rogojampi, Kabupaten Banyuwangi, Jawa Timur 68462"
        },
        phone: {
            main: "(0333) 631149",
            emergency: "(0333) 631149",
            whatsapp: "+62333631149",
            fax: "(0333) 631150"
        },
        email: {
            info: "info@rsumrogojampi.com",
            emergency: "emergency@rsumrogojampi.com",
            admin: "admin@rsumrogojampi.com"
        },
        website: "https://rsumrogojampi.com",
        socialMedia: {
            facebook: "https://facebook.com/rsumrogojampi",
            instagram: "https://instagram.com/rsumrogojampi",
            youtube: "https://youtube.com/@rsumrogojampi",
            twitter: "https://twitter.com/rsumrogojampi"
        }
    },
    
    hours: {
        general: "Buka 24 Jam Setiap Hari",
        emergency: "24/7 Tanpa Henti",
        outpatient: "24 Jam",
        pharmacy: "24 Jam",
        laboratory: "24 Jam",
        radiology: "24 Jam"
    },
    
    location: {
        province: "East Java",
        provinceId: "Jawa Timur",
        regency: "Banyuwangi",
        district: "Rogojampi",
        coordinates: {
            latitude: -8.2543,
            longitude: 114.3178
        },
        timezone: "Asia/Jakarta",
        region: "Indonesia Timur"
    },
    
    facilities: {
        bedCapacity: 150,
        icuBeds: 12,
        emergencyBeds: 8,
        operatingRooms: 4,
        ambulances: 3,
        parkingSpaces: 100
    },
    
    departments: [
        "Instalasi Gawat Darurat",
        "Rawat Jalan",
        "Rawat Inap", 
        "Kamar Operasi",
        "ICU/ICCU",
        "Laboratorium",
        "Radiologi",
        "Farmasi",
        "Fisioterapi",
        "Hemodialisa"
    ],
    
    specializations: [
        "Spesialis Jantung",
        "Spesialis Penyakit Dalam", 
        "Spesialis Kandungan",
        "Spesialis Anak",
        "Spesialis Bedah",
        "Spesialis Mata",
        "Spesialis THT",
        "Spesialis Kejiwaan",
        "Spesialis Kulit & Kelamin",
        "Spesialis Syaraf"
    ],
    
    insurance: [
        "BPJS Kesehatan",
        "BPJS Ketenagakerjaan", 
        "Asuransi Swasta",
        "Jamkesmas",
        "Jamkesda",
        "Askes",
        "Jamsostek"
    ],
    
    website: {
        version: "2.0.0",
        lastUpdated: "2025-01-15",
        developer: "AlandPutraY",
        copyright: "Copyright © 2025 by AlandPutraY. All rights reserved.",
        theme: {
            primaryColor: "#00b4d8",
            secondaryColor: "#0077b6",
            accentColor: "#90e0ef"
        },
        features: [
            "Responsive Design",
            "Local Database",
            "Admin Panel",
            "Contact Management",
            "Doctor Scheduling",
            "Service Management"
        ]
    },
    
    emergency: {
        codes: {
            "Code Blue": "Cardiac/Respiratory Arrest",
            "Code Red": "Fire Emergency",
            "Code Black": "Security Emergency",
            "Code Yellow": "Missing Patient",
            "Code Green": "Emergency Activation"
        },
        procedures: [
            "Call (0333) 631149 immediately",
            "Provide clear location information",
            "Stay on the line until help arrives",
            "Follow dispatcher instructions"
        ]
    },
    
    quality: {
        accreditation: "KARS (Komisi Akreditasi Rumah Sakit)",
        certifications: [
            "ISO 9001:2015",
            "KARS Paripurna",
            "Halal Certificate"
        ],
        awards: [
            "Best Hospital Service 2024",
            "Patient Safety Excellence",
            "Community Choice Award"
        ]
    }
	
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = HOSPITAL_CONFIG;
}

if (typeof window !== 'undefined') {
    window.HOSPITAL_CONFIG = HOSPITAL_CONFIG;
}
