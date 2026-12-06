import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonItem, IonList, IonLabel, IonButton, IonIcon, IonImg, IonFab, IonFabButton } from '@ionic/angular';
import { MenuService } from '../../services/menu.service';
import { Restaurant } from '../../models/restaurant.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Dish } from '../../models/dish.model';
import { addIcons } from 'ionicons';
import { addOutline, starOutline, timeOutline } from 'ionicons/icons';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe,IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonItem, IonList, IonLabel, IonButton, IonIcon, IonImg, IonFab, IonFabButton],
  selector: 'app-restaurant',
  styleUrl: './restaurant.page.scss',
  templateUrl: './restaurant.page.html',
})
export class RestaurantPage {

  constructor(private menuService: MenuService ,private route: ActivatedRoute,private router: Router){
    addIcons({addOutline,starOutline,timeOutline});
  }

  restaurant: Restaurant = {} as Restaurant;
  dishes: Dish[] = [];

  selectedRestaurantId:number = 0;

  ngOnInit(): void {
    // Obtenció del paràmetre d'URL :id
    this.selectedRestaurantId =  parseInt(this.route.snapshot.paramMap.get('id')!);

    this.restaurant = this.menuService.getRestaurant(this.selectedRestaurantId) as Restaurant;
    this.dishes = this.menuService.getDishes(this.selectedRestaurantId);
  }

  viewDish(dishId: number): void {
    this.router.navigate(['/dish', dishId], {
      queryParams: { restaurantId: this.restaurant.id }
    });
  }

}
