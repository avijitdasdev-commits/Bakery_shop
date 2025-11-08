import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { FormsModule } from '@angular/forms';
  

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  products : any[] = [
  {
     id : 1,
    name: "Chocolate Cake",
    category: "Cake",
    price: 450,
    available: true,
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRrUVWLx70caUybwXOtJLC9cYoS0aPjR6F2xCN3JqK8ZANJsOLYjG4ceDZjgBKx_b119ce9JyLr86ngNN_s0dfkjrCwPoayTDTHA049QCq5"
  },
  {
    id: 2,
    name: "French Baguette",
    category: "Bread",
    price: 120,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWP8ZInqTiQKMmhNqoj_FSfCIMdANhE_NIEQ&s"
  },
  {
    id: 3,
    name: "Croissant",
    category: "Pastry",
    price: 60,
    available: false,
    image: "https://sarahsvegankitchen.com/wp-content/uploads/2024/05/Vegan-Croissants-1.jpg"
  },
  {
    id: 4,
    name: "Red Velvet Cupcake",
    category: "Cake",
    price: 80,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRPmvEYzqxuSvdEcU3jfJ4F3seEclo3fGiG8VkHTnagzokPiO1sYqKVz_6s5QLOb2OPGcdnAc67ldR_zdHL2hiNNFC-ONIA"
  },
  {
    id: 5,
    name: "Oatmeal Cookies",
    category: "Cookie",
    price: 150,
    available: true,
    image: "https://www.seriouseats.com/thmb/69Ewk0PbM5TOujiRV1CCm6wLXZM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20241007-SEA-OatmealRaisinCookies-FredHardy-Hero-94-70645ebdd8c540488081305b4cfc6e19.jpg"
  },
  {
    id: 6,
    name: "Garlic Bread",
    category: "Bread",
    price: 90,
    available: true,
    image: "https://thetableofspice.com/wp-content/uploads/2022/12/DSC_5906.jpg"
  },
  {
    id: 7,
    name: "Blueberry Muffin",
    category: "Pastry",
    price: 70,
    available: false,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUzt_RD7uxGPxeR2sQVYnTKtQALj-IIMP5eA&s"
  },
  {
    id: 8,
    name: "Butter Cookies",
    category: "Cookie",
    price: 130,
    available: true,
    image: "https://www.allrecipes.com/thmb/eJJ9e3x9Qrp1ZfqrkMjgfYyLu0k=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ALR-16773-gooey-butter-cookies-VAT-4x3-f6e5f486d65a4f5f9aec619bace6bc1b.jpg"
  }
];
category:string='All'
  isShow: boolean = false;
  fun() {
    this.isShow = true;
  }
  closeBox() {
     this.isShow = false;
  }
}

