---
draft: "false"
publish: "true"
---
# Context

I went on vacation and beforehand made sure my laptop was ready to remotely access my infrastructure, so then I could update, patch, and manage while I was away. 

Everything was prepared and working **locally**, so I went on vacation. 

While there my laptop internet wasn't working correctly, and I instinctively turned off Tailscale to test without it. 
 
  It mostly worked, so I knew something was up with my Tailscale, either the client or the server.  
 
 So AI and I started to troubleshoot.
 
# Troubleshooting

With AI Assistance. 

We ran through some commands like `dig`, `ping`, and `nslookup`.

Most of the commands used were pointing at public IPs. This was to see if my DNS could reach the internet.

In this test they did respond, somewhat, so it wasn't my internet per se.

We then tried `tailscale netcheck` and `tailscale ping some-home-node`
Which timed out, so at this point it highly pointed towards the DNS path. 

 So at this point I kinda knew what was wrong, because I know my setup for this specifically pretty well, so I assumed that the IP used was LAN only in my Headscale configuration. 

So I SSHed into HeadscaleLXC, did a little of `nano path-to-config` and changed it to Quad9 IPs, called it a day. 

Next morning, I had no  access to anything on my net.

Now I knew right away why, my firewall didn't allow Quad9, at the time of change I wasn't thinking.  

Now at this point the AI was going in cycles a little bit, but that might have been me not understanding how Tailscale client works.

We went and tried `tailscale status`, which showed it normal, but nothing was working so I assume my VMs themselves didn't have DNS anymore since I assumed the firewall blocked them.

Luckily the AI reminded me that I had Headplane and was able to update the DNS configuration again. 

Unfortunately I figured out quickly that with no DNS… No VM could get the new IPs,
so I didn't know what to do.

And at this point I gave up on AI and started messing around myself.

Sadly can't recall this part fully.

  At some point I noticed I had access on my phone still, my phone had Tailscale  and it was cached, I now know my laptop probably cached something but was still updated with some as well.
  
  Now with my phone I was able to restart HeadscaleLXC using PatchMon which updated Tailscale and I was able to then have access to that again for some reason. 
 
 I then proceeded to do the same with PatchMon VM, which cleared my phone cache, and I was locked out.
 
 I attempted to SSH from phone, but again didn't think of my firewall. The firewall only allows certain IPs to SSH from my tailnet. 
 
Now at this point I truly lost access, and I wasn't able to get it fixed, so I had to wait until I got home to fix it, sadly this one I wasn't able to win. lol

I accepted defeat. 
# Mistakes

1. I used a LAN IP for my Tailscale DNS, without properly and securely making it access publicly. So it ended up being LAN only. 

2. Tried to fix DNS outside of my network.

3. Swapped DNS to Quad9 without thinking. My firewall doesn't allow Quad9 IPs. 

4. Updated PatchMon VM which updated Tailscale, and in turn made me truly lose access. This was a pretty big mistake. 
   
# Lessons

1. Properly test DNS outside of network if it's supposed to be used outside.

2. Don't change DNS while remotely accessing stuff. 

3. Think more thoroughly before doing a change. 

4. In the future, I will hopefully not need to, but if my DNS breaks, I will just do **`tailscale set --accept-dns=false`**

5. Have more than one secured backdoor.

6. Don't let the fix depend on the thing that's failing
# My Solution

The solution I believe that will fix this is to properly set up a DNS server, either Pi-hole or AdGuard, and make a secure backdoor other than just Tailscale.

