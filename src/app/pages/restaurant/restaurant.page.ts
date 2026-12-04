import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton } from '@ionic/angular';
import { MenuService } from '../../services/menu.service';
import { Restaurant } from '../../models/restaurant.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton],
  selector: 'app-restaurant',
  styleUrl: './restaurant.page.scss',
  templateUrl: './restaurant.page.html',
})
export class RestaurantPage {

  constructor(private menuService: MenuService ,private route: ActivatedRoute){
  }

  restaurant: Restaurant = {} as Restaurant;

  selectedRestaurantId:number = 0;

  ngOnInit(): void {
    // Obtenció del paràmetre d'URL :id
    this.selectedRestaurantId =  parseInt(this.route.snapshot.paramMap.get('id')!);

    this.restaurant = this.menuService.getRestaurant(1) as Restaurant;
  }

}
