import { Injectable } from '@angular/core';
import { BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { NotificationComponent } from './components/Modals/notification/notification.component';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  bsModalRef ?: BsModalRef;
  constructor(private modalService: BsModalService) { }

  showNotificationModal(isSuccess: boolean, title: string, message: string) {
    const initialState: ModalOptions = {
      initialState: {
        isSuccess: isSuccess,
        title: title,
        message: message
      }
    };
    this.bsModalRef = this.modalService.show(NotificationComponent, initialState);
  }
}

