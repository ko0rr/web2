FROM quay.io/wildfly/wildfly:latest-jdk21
COPY build/libs/myapp.war /opt/jboss/wildfly/standalone/deployments/ROOT.war
RUN /opt/jboss/wildfly/bin/add-user.sh admin admin --silent
EXPOSE 8080 9990
CMD ["/opt/jboss/wildfly/bin/standalone.sh", "-b", "0.0.0.0", "-bmanagement", "0.0.0.0"]