import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar} from '@ionic/react';

const Template1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
              <IonMenuButton></IonMenuButton>
              <IonTitle>Hiii</IonTitle>
          </IonButtons>
          
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
          <h1>Favoutrites</h1>
      </IonContent>
    </IonPage>
  );
};

export default Template1;
