import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import GroupsIcon from '@mui/icons-material/Groups';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import SportsIcon from '@mui/icons-material/Sports';

import "./index.css";
import { page } from "./content";
import Team from "./team";
import Championship from "./championship";
import Game from "./game";
import useHome from "./useHome";

function Home() {
  const { numberPage, setnumberPage } = useHome()
  const pages = [<Team />, <Championship />, <Game />];
  return (
    <>
      {pages[numberPage]}
      < Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }
      } elevation={3} >
        <BottomNavigation
          showLabels
          onChange={(event, newValue) => {
            setnumberPage(newValue);
          }}
        >
          <BottomNavigationAction label={page.bottoNav.team} icon={<GroupsIcon />} />
          <BottomNavigationAction label={page.bottoNav.championship} icon={<EmojiEventsIcon />} />
          <BottomNavigationAction label={page.bottoNav.game} icon={<SportsIcon />} />
        </BottomNavigation>
      </Paper >
    </>
  );
}

export default Home;
