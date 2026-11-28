import AsyncStorage from '@react-native-async-storage/async-storage';

// Nama "laci" tempat daftar favorit disimpan di HP.
const KUNCI_FAVORIT = 'daftar-favorit';

// Membaca daftar id favorit yang tersimpan. Jika belum ada, hasilnya [].
export async function muatFavorit() {
  const teks = await AsyncStorage.getItem(KUNCI_FAVORIT);
  if (teks === null) {
    return [];
  }
  return JSON.parse(teks);
}

// Menyimpan daftar id favorit ke penyimpanan HP.
export async function simpanFavorit(daftarId) {
  await AsyncStorage.setItem(KUNCI_FAVORIT, JSON.stringify(daftarId));
}
