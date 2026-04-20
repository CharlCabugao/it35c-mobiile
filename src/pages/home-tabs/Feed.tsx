import { IonButtons, IonButton, IonGrid, IonLabel, IonCol, IonRow, IonIcon, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonHeader, IonItem, IonList, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { chatboxEllipsesOutline, shareOutline, thumbsUpOutline} from 'ionicons/icons';

const Feed: React.FC = () => {

  const games = [
    {name: 'Pokemon Yellow'},
    {name: 'Pokemon Red'},
    {name: 'Pokemon Blue'}
  ]


  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton></IonMenuButton>
            <IonTitle>Feed</IonTitle>
          </IonButtons>

        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonList>
          <IonCard>
      <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/card-media.png" />
      <IonCardHeader>
        <IonCardTitle>Card Title</IonCardTitle>
        <IonCardSubtitle>Card Subtitle</IonCardSubtitle>
      </IonCardHeader>

      <IonCardContent>Here's a small text description for the card content. Nothing more, nothing less.</IonCardContent>
      <IonGrid>
        <IonRow> 

          <IonCol>
            <IonButton fill="clear">
              <IonIcon icon="thumbsUpOutline">             </IonIcon>
              <IonLabel >
              </IonLabel>
            </IonButton>
          </IonCol>
            
        </IonRow>
      </IonGrid>
    </IonCard>


        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Feed;