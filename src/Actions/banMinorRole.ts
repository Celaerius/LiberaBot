import { Events } from 'discord.js';

const MINOR_ROLE_ID = process.env.MINOR_ROLE_ID;

export function banMinorRole(client) {
    client.on(Events.GuildMemberUpdate, async (oldMember, newMember) => {
        if (!MINOR_ROLE_ID) return;

        const hasRole = newMember.roles.cache.has(MINOR_ROLE_ID);
        const hadRole = oldMember.partial ? false : oldMember.roles.cache.has(MINOR_ROLE_ID);
        if (!hasRole || hadRole) return;

        try {
            // MP d'explication (échoue en silence si ses MP sont fermés)
            await newMember.send("Ce serveur est réservé aux 18 ans et plus, tu as donc été banni.").catch(() => {});
            await newMember.ban({ reason: 'A pris le rôle mineur (-18) sur un serveur +18' });
            console.log(`${newMember.user.tag} banni (rôle -18)`);
        } catch (error) {
            console.error('Ban impossible :', error);
        }
    });
}