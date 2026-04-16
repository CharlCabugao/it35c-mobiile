import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar} from '@ionic/react';

const feed: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
              <IonMenuButton></IonMenuButton>
              <IonTitle>template</IonTitle>
          </IonButtons>
          
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
          <h1>feed</h1>
      </IonContent>
    </IonPage>
  );
};

export default feed;
