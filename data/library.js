// Kalam aur kitabon ke PDF purani site (zeeshanhaider.com.pk) par hain
const OLD = 'https://zeeshanhaider.com.pk/themes/pdfs/';
window.KALAM_PDFS = [
 "Aah Ba Khail Yateeman","Al Ajal Al Ajal Yaa Baqiyat Ullah","Al Atash Al Atash","Al widaa",
 "Alwida Alwida Ya Shaheed e Be Khata","Aye Rabb e Jahan","Ban Ja To Mera Zamin Ro'on Gi Phir Kabhi Na",
 "Bazar Aa Gaya Hai Darbar Aa Raha Hai","Bism e Rabbul Hussain","Dam Torte Akbar Ko Pidar Dekh Raha Hai",
 "Dasht e Bla Main Aye Shah Sar Kitney Ky Liye","Faryaad Yaa Khuda yaa","Gham e Hussain hai wo Muojzaa Zamane Mein",
 "Gham e Hussain Main Aanso Jo Ham Bhain Gay","Hai Hamari Darsgah Karbala Karbala","Har Maatmi key Dil ki Maula Yahi Dua hai",
 "Har Shab Gham e Hussain Main Rote Hain Ambiyaa","Har Zakhm Chomti Hain Salwat Parh Rahi Hain",
 "Hay Shab e Ashur ye hay Shab e Ashur","Haye Mera Hussain Haye Mera Hussain","Hussain Agar Nahi Dil Main To Admin Kia Hai",
 "Istaghasa","Jab Ada Khanjar Ky Neche Sajda e Haq Ho Gaya","Jab Tak Ali Akbar Ki Man Zinda Rahi Roti Rahi",
 "Jawan Gi Tere Nal Main Islam Bchawan Gi"
].map(n => ({ title: n, url: OLD + 'kalam/' + encodeURIComponent(n) + '.pdf' }));

window.BOOKS = [
 "Alamaat-e-Zahoor Imam Mahdi (A.S)","Hazarat Hood (A.S)","Imam Raza (A.S)","Imam Sadiq (A.S)","Jhoti Ghawahi",
 "Mahdi (A.S) - Hadees Ki Roshni Main","Mohsin Naqvi - Haq e Ailea","Mohsin Naqvi - Sada e Mohsin",
 "Nahjul Balagah - Urdu","Qayamat","Quran Aor Akhlaqi Tarbeyat","Sawal Awam Ke Jawab Imam (A.S) Ke","Taqwa","Waliyat e Faqeeh"
].map(n => ({ title: n, url: OLD + 'books/' + encodeURIComponent(n) + '.pdf' }));

// Audio track ka naam -> us ka likha hua kalam (PDF ka naam)
window.TRACK_KALAM = {
 "Ae Rab-e-Jahan": "Aye Rabb e Jahan",
 "Ban Ja Tu Mera Zamin": "Ban Ja To Mera Zamin Ro'on Gi Phir Kabhi Na",
 "Gham Hussain Main": "Gham e Hussain Main Aanso Jo Ham Bhain Gay",
 "Islam Bachawan Gi (Punjabi)": "Jawan Gi Tere Nal Main Islam Bchawan Gi",
 "Dum Torte Akbar": "Dam Torte Akbar Ko Pidar Dekh Raha Hai",
 "Sajda-e-Haq": "Jab Ada Khanjar Ky Neche Sajda e Haq Ho Gaya",
 "Altash Alatash": "Al Atash Al Atash",
 "Har Zakham Choomti Hain": "Har Zakhm Chomti Hain Salwat Parh Rahi Hain",
 "Hussain Agar Nahin": "Hussain Agar Nahi Dil Main To Admin Kia Hai",
 "Har Matami Ki Dil Ki": "Har Maatmi key Dil ki Maula Yahi Dua hai",
 "Gham-e-Hussain Kai Woh": "Gham e Hussain hai wo Muojzaa Zamane Mein",
 "Jab Tak Ali Akbar Ki Maa": "Jab Tak Ali Akbar Ki Man Zinda Rahi Roti Rahi",
 "Dasht Bala Mein Aye Shah": "Dasht e Bla Main Aye Shah Sar Kitney Ky Liye"
};
