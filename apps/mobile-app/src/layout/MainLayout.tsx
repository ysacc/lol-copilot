import React from 'react';
import { IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/react';
import { Route, Redirect } from 'react-router-dom';
import { chatbubbleEllipsesOutline, gridOutline, statsChartOutline, libraryOutline } from 'ionicons/icons';

import Dashboard from '../features/dashboard/components/Dashboard';
import ChampionsPage from '../features/champions/components/ChampionsPage';
import ItemsPage from '../features/items/components/ItemsPage';
import BuildsPage from '../features/builds/components/BuildsPage';
import Chat from '../pages/Chat';
import GlobalMusicPlayer from '../components/GlobalMusicPlayer';

const MainLayout: React.FC = () => {
    return (
        <IonTabs>
            <IonRouterOutlet>
                <Route exact path="/dashboard" component={Dashboard} />
                <Route exact path="/champions" component={ChampionsPage} />
                <Route exact path="/items" component={ItemsPage} />
                <Route exact path="/builds" component={BuildsPage} />
                <Route exact path="/chat" component={Chat} />
                <Route exact path="/">
                    <Redirect to="/dashboard" />
                </Route>
            </IonRouterOutlet>

            <GlobalMusicPlayer />

            <IonTabBar slot="bottom">
                <IonTabButton tab="dashboard" href="/dashboard">
                    <IonIcon icon={statsChartOutline} />
                    <IonLabel>Dash</IonLabel>
                </IonTabButton>

                <IonTabButton tab="champions" href="/champions">
                    <IonIcon icon={gridOutline} />
                    <IonLabel>Champs</IonLabel>
                </IonTabButton>

                <IonTabButton tab="items" href="/items">
                    <IonIcon icon={libraryOutline} />
                    <IonLabel>Items</IonLabel>
                </IonTabButton>

                <IonTabButton tab="builds" href="/builds">
                    <IonIcon icon={libraryOutline} />
                    <IonLabel>Builds</IonLabel>
                </IonTabButton>

                <IonTabButton tab="chat" href="/chat">
                    <IonIcon icon={chatbubbleEllipsesOutline} />
                    <IonLabel>Copilot</IonLabel>
                </IonTabButton>
            </IonTabBar>
        </IonTabs>
    );
};

export default MainLayout;
