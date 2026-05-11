import { IonPage, IonHeader, IonToolbar, IonTitle, IonButton, IonContent, useIonRouter, IonIcon } from '@ionic/react';
import { supabase } from '../components/lib/supabaseClient';
import { logoGoogle } from 'ionicons/icons';

const Login: React.FC = () => {
  const navigation = useIonRouter();

  const dologin = () => {
    navigation.push('/app', 'forward', 'replace');
  }

  const signinwithgoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/app`
      }
    });
  };


return (

  <IonPage>
 <IonHeader>
  <IonToolbar>
    <IonTitle>Login</IonTitle>
     </IonToolbar>
</IonHeader>

    
    <IonContent className="ion-padding">

      <IonButton expand="full" onClick={()=> dologin()}>
        <IonIcon icon={logoGoogle} />
        continue with google
      </IonButton>
    
    </IonContent>
 
  </IonPage>


);
};

export default Login;