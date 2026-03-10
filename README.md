1. Run `docker run -it -p 6379:6379 ubuntu:22.04`
This will install ubuntu in a docker container.
2. You will see `root@ae2ec01091be:/#` something like this. The text after 'root@' is your container ID. Note this ID.
3. Type `exit` in the terminal.
4. Run `docker ps -a`. Select the container which has the noted ID and copy its name.
5. Run `docker rename copied_container_name my_ubuntu`. 'my_ubuntu' is the new name of your container.
6. Run `docker start -ai my_ubuntu`.
7. Run `apt-get update` then `apt-get install python3`.
8. Run `apt install python3-venv python3-pip`. Also install node
`apt update`
`apt install -y curl`
`curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash`
`nvm install --lts`
`nvm use NODE_VERSION`.
9. Create a virtual env using `python3 -m venv django-env`.
10. Create a project directory `mkdir project`.
11. Run `chmod +x django-env/bin/activate` for granting permission to create run virtual environment.
12. Download containers extension in VS code.
13. Select your container and right click on it & select "Attach Visual Studio Code" option. You can open VS code in the project directory using File > Open Folder.
14. Activate virtual environment using `source django-env/bin/activate` (Path may differ).
15. Go to the 'project' directory and create a `requirements.txt`.
16. Install django and create a project.

