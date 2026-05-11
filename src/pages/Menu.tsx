import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonItem, IonMenu, IonMenuButton, IonMenuToggle, IonPage, IonRouterOutlet, IonSplitPane, IonTitle, IonToolbar, useIonRouter } from '@ionic/react';
import { Route, Redirect } from 'react-router';
import { homeOutline, informationOutline, logOutOutline, settingsOutline } from 'ionicons/icons';
import Home from './Home';
import Page1 from './Page1';
import Page2 from './Page2';
import { supabase } from '../components/lib/supabaseClient';

const Template: React.FC = () => {
const navigation = useIonRouter();
const path = [
  {name:"Home", url:"/Home", icon: homeOutline},
  {name:"Page1", url:"/Page1", icon: informationOutline},
  {name:"Page2", url:"/Page2", icon: settingsOutline}
];

const handleLogout = async () => {
  await supabase.auth.signOut();
  navigation.push('/','root', 'replace');
};

  return (
    <IonPage>
      <IonSplitPane contentId="main">
        <IonMenu contentId="main">
          <IonHeader>
            <IonToolbar>
              <IonTitle>Menu</IonTitle>
            </IonToolbar>
          </IonHeader>

          <IonContent>
              {path.map((item,index) => (
                <IonMenuToggle key={index}>
                  <IonItem routerLink={item.url} routerDirection="forward">
                    <IonIcon icon={item.icon} slot="start">
                    </IonIcon>
                     {item.name}
                  </IonItem>
                </IonMenuToggle>
              ))}

              <IonButton routerLink="/" routerDirection="back" expand="full" onClick={handleLogout}>
              <IonIcon icon={logOutOutline} slot="start"></IonIcon>
              logout
              </IonButton>

          </IonContent>

        </IonMenu>

        <IonRouterOutlet id="main">
            <Route exact path="/app/home" component={Home} />
            <Route exact path= "/app">
            <Redirect to="/app/home" />
             <Route exact path="/app/Page1" component={Page1} />
              <Route exact path="/app/Page2" component={Page2} />
            </Route>
        </IonRouterOutlet>

      </IonSplitPane>
    </IonPage>

  );
};

export default Template;
